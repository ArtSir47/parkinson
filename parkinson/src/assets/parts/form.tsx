import { Controller, useForm } from 'react-hook-form'
import { useState, useEffect } from 'react'

type FormValues = {
	name: string
	email: string
	phone: string
	bookFormat: 'print' | 'ebook'
	amount?: number
	productName?: string
	// Hidden fields for lead quality
	fbc?: string
	fbp?: string
	userIp?: string
	userAgent?: string
	utmSource?: string
	utmMedium?: string
	utmCampaign?: string
	referrer?: string
	deviceType?: string
	timezone?: string
	language?: string
}

interface FormProps {
	variant?: 'dark' | 'light'
	returnUrl?: string
	bookTitle?: string
	pixelId?: string
}

const phoneMaskPattern = /^\+38 \(\d{3}\) \d{3}-\d{2}-\d{2}$/

const pricingByFormat = {
	print: {
		label: 'Паперова книга',
		currentPrice: '550 грн',
		oldPrice: '1100 грн',
		priceHint: 'Обмежена кількість: залишилось 100 місць для пронумерованих примірників з автографом',
	},
	ebook: {
		label: 'Електронна книга',
		currentPrice: '399 грн',
		oldPrice: '800 грн',
		priceHint: 'Формат: EPUB та FB2',
	},
} as const

// Helper function to collect hidden lead quality data
const collectLeadData = async () => {
	const data: Partial<FormValues> = {
		userAgent: navigator.userAgent,
		deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? 'mobile' : 'desktop',
		timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
		language: navigator.language || navigator.languages?.[0] || 'unknown',
		referrer: document.referrer || '',
	}

	// Get Facebook Pixel IDs from localStorage or URL
	try {
		const fbp = localStorage.getItem('_fbp')
		if (fbp) data.fbp = fbp

		const fbc = localStorage.getItem('_fbc')
		if (fbc) data.fbc = fbc
	} catch (e) {
		console.warn('Could not access localStorage:', e)
	}

	// Extract UTM parameters from URL
	const params = new URLSearchParams(window.location.search)
	data.utmSource = params.get('utm_source') || undefined
	data.utmMedium = params.get('utm_medium') || undefined
	data.utmCampaign = params.get('utm_campaign') || undefined

	// Get user IP (optional - requires backend call)
	try {
		const ipResponse = await fetch('https://api.ipify.org?format=json')
		const ipData = await ipResponse.json()
		data.userIp = ipData.ip
	} catch (e) {
		console.warn('Could not fetch IP:', e)
	}

	return data
}

const formatPhone = (value: string) => {
	const digits = value.replace(/\D/g, '').replace(/^38/, '').slice(0, 10)

	if (!digits) {
		return ''
	}

	let masked = '+38 '

	if (digits.length > 0) {
		masked += `(${digits.slice(0, 3)}`
	}

	if (digits.length >= 3) {
		masked += ')'
	}

	if (digits.length > 3) {
		masked += ` ${digits.slice(3, 6)}`
	}

	if (digits.length > 6) {
		masked += `-${digits.slice(6, 8)}`
	}

	if (digits.length > 8) {
		masked += `-${digits.slice(8, 10)}`
	}

	return masked
}

function Form({ variant = 'dark', bookTitle = '«Закон Паркінсона»', pixelId = '946273174437593' }: FormProps) {
	const [isLoading, setIsLoading] = useState(false)
	const [submitError, setSubmitError] = useState<string | null>(null)

	const {
		register,
		control,
		watch,
		handleSubmit,
		setValue,
		formState: { errors, isSubmitSuccessful },
	} = useForm<FormValues>({
		defaultValues: {
			name: '',
			email: '',
			phone: '',
			bookFormat: 'print',
			userAgent: '',
			deviceType: 'desktop',
			timezone: '',
			language: '',
		},
	})

	// Collect hidden lead quality data on component mount
	useEffect(() => {
		const initializeHiddenData = async () => {
			const leadData = await collectLeadData()
			Object.entries(leadData).forEach(([key, value]) => {
				if (value) {
					setValue(key as keyof FormValues, value)
				}
			})
		}
		initializeHiddenData()
	}, [setValue])

	const selectedFormat = watch('bookFormat') || 'print'
	const selectedPricing = pricingByFormat[selectedFormat]

	const onSubmit = async (data: FormValues) => {
		setIsLoading(true)
		setSubmitError(null)

		try {
			// Extract price from string (e.g., "700 грн" -> 700)
			const priceMatch = selectedPricing.currentPrice.match(/\d+/)
			const amount = priceMatch ? parseInt(priceMatch[0]) : 0

			if (amount <= 0) {
				throw new Error('Некоректна сума')
			}

			// Generate dynamic returnUrl based on book format
			const dynamicReturnUrl = data.bookFormat === 'ebook' 
				? 'https://lima.stalevi-book.com/download'
				: 'https://lima.stalevi-book.com/congratulation'

			// Prepare form data including hidden fields
			const formData: Record<string, string> = {
				name: data.name,
				email: data.email,
				phone: data.phone,
				bookFormat: data.bookFormat,
				amount: String(amount),
				productName: selectedPricing.label,
				bookTitle: bookTitle,
				returnUrl: dynamicReturnUrl,
				pixelId: pixelId,
				// Add hidden lead quality fields
				...(data.userAgent && { userAgent: data.userAgent }),
				...(data.deviceType && { deviceType: data.deviceType }),
				...(data.timezone && { timezone: data.timezone }),
				...(data.language && { language: data.language }),
				...(data.referrer && { referrer: data.referrer }),
				...(data.fbc && { fbc: data.fbc }),
				...(data.fbp && { fbp: data.fbp }),
				...(data.userIp && { userIp: data.userIp }),
				...(data.utmSource && { utmSource: data.utmSource }),
				...(data.utmMedium && { utmMedium: data.utmMedium }),
				...(data.utmCampaign && { utmCampaign: data.utmCampaign }),
			}

			// Send form data to backend
			const response = await fetch(
				'https://stalevi-book.com/wp-content/themes/bootcommerce-child-main/inc/forms-handler/forms-handler.php',
				{
					method: 'POST',
					headers: {
						'Content-Type': 'application/x-www-form-urlencoded',
					},
					body: new URLSearchParams(formData).toString(),
				}
			)

			const result = await response.json()

			if (!result.success) {
				throw new Error(result.message || 'Помилка при обробці замовлення')
			}

			// Create hidden form for WayForPay redirect
			const form = document.createElement('form')
			form.method = 'POST'
			form.action = 'https://secure.wayforpay.com/pay'
			form.style.display = 'none'

			// Add payment parameters to form
			Object.entries(result.paymentData).forEach(([key, value]) => {
				const input = document.createElement('input')
				input.type = 'hidden'
				input.name = key
				input.value = String(value)
				form.appendChild(input)
			})

			document.body.appendChild(form)
			form.submit()
		} catch (error) {
			setIsLoading(false)
			setSubmitError(error instanceof Error ? error.message : 'Невідома помилка')
			console.error('Form submission error:', error)
		}
	}

	const labelClasses = variant === 'light' ? 'text-gray-700' : 'text-zinc-100'
	const inputClasses = variant === 'light' 
		? 'border-gray-300 bg-white text-gray-800 focus:border-blue-600 focus:ring-2 focus:ring-blue-100'
		: 'border-zinc-700 bg-zinc-900/60 text-zinc-100 focus:border-orange-400'
	const errorClasses = variant === 'light' ? 'text-orange-600' : 'text-orange-300'
	const optionClasses = variant === 'light'
		? 'border-gray-300 bg-white text-gray-700'
		: 'border-zinc-700 bg-zinc-900/60 text-zinc-200'
	const selectedOptionClasses = variant === 'light'
		? 'border-[#c10a0d] ring-2 ring-[#c10a0d]/20'
		: 'border-[#c10a0d] ring-2 ring-[#c10a0d]/30'

	return (
		<div className="space-y-4">
			<div className="mb-4 flex flex-wrap items-center justify-between gap-3">
				<div className="flex items-center gap-3 w-[210px]">
					<span className="text-3xl font-bold text-[#c10a0d]">{selectedPricing.currentPrice}</span>
					{selectedPricing.oldPrice ? (
						<span className={`text-xl line-through ${variant === 'light' ? 'text-gray-400' : 'text-zinc-500'}`}>
							{selectedPricing.oldPrice}
						</span>
					) : null}
				</div>
				{selectedPricing.priceHint ? (
					<p className={`text-sm w-[calc(100%-225px)] text-end ${variant === 'light' ? 'text-gray-500' : 'text-zinc-400'}`}>
						{selectedPricing.priceHint}
					</p>
				) : null}
			</div>
			<form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
				{submitError && (
					<div className={`rounded-lg p-3 text-sm ${variant === 'light' ? 'bg-red-50 text-red-800' : 'bg-red-900/30 text-red-300'}`}>
						⚠️ {submitError}
					</div>
				)}

				{/* Hidden fields for lead quality tracking */}
				<input type="hidden" {...register('userAgent')} />
				<input type="hidden" {...register('deviceType')} />
				<input type="hidden" {...register('timezone')} />
				<input type="hidden" {...register('language')} />
				<input type="hidden" {...register('referrer')} />
				<input type="hidden" {...register('fbc')} />
				<input type="hidden" {...register('fbp')} />
				<input type="hidden" {...register('userIp')} />
				<input type="hidden" {...register('utmSource')} />
				<input type="hidden" {...register('utmMedium')} />
				<input type="hidden" {...register('utmCampaign')} />

				<div>
					<p className={`mb-2 block text-sm font-medium ${labelClasses}`}>Формат книги</p>
					<div className="grid gap-2 sm:grid-cols-2">
						{(Object.keys(pricingByFormat) as Array<keyof typeof pricingByFormat>).map((format) => {
							const option = pricingByFormat[format]
							const isSelected = selectedFormat === format

							return (
								<label
									key={format}
									className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 transition ${optionClasses} ${isSelected ? selectedOptionClasses : ''}`}
								>
									<span className="text-sm font-medium">{option.label}</span>
									<input
										type="radio"
										value={format}
										className="h-4 w-4 accent-[#c10a0d]"
										{...register('bookFormat', { required: 'Оберіть формат книги' })}
									/>
								</label>
							)
						})}
					</div>
					{errors.bookFormat ? <p className={`mt-2 text-sm ${errorClasses}`}>{errors.bookFormat.message}</p> : null}
				</div>

				<div>
					<input
						id="name"
						type="text"
						autoComplete="name"
						className={`w-full rounded-xl border px-4 py-3 outline-none transition ${inputClasses}`}
						placeholder="Ваше ім'я"
						{...register('name', {
							required: "Вкажіть ім'я",
							minLength: {
								value: 2,
								message: "Ім'я має містити мінімум 2 символи",
							},
						})}
					/>
					{errors.name ? <p className={`mt-2 text-sm ${errorClasses}`}>{errors.name.message}</p> : null}
				</div>

				<div>
						<input
							id="email"
							type="email"
							autoComplete="email"
						className={`w-full rounded-xl border px-4 py-3 outline-none transition ${inputClasses}`}
							placeholder="name@example.com"
							{...register('email', {
								required: 'Вкажіть e-mail',
								pattern: {
									value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
									message: 'Вкажіть коректний e-mail',
								},
							})}
						/>
						{errors.email ? <p className={`mt-2 text-sm ${errorClasses}`}>{errors.email.message}</p> : null}
					</div>

					<div>
						
						<Controller
							name="phone"
							control={control}
							rules={{
								required: 'Вкажіть номер телефону',
								pattern: {
									value: phoneMaskPattern,
									message: 'Формат: +38 (0XX) XXX-XX-XX',
								},
							}}
							render={({ field }) => (
								<input
									{...field}
									id="phone"
									type="tel"
									autoComplete="tel"
								className={`w-full rounded-xl border px-4 py-3 outline-none transition ${inputClasses}`}
									placeholder="+38 (0XX) XXX-XX-XX"
									onChange={(event) => field.onChange(formatPhone(event.target.value))}
								/>
							)}
						/>
						{errors.phone ? <p className={`mt-2 text-sm ${errorClasses}`}>{errors.phone.message}</p> : null}
				</div>

				<button
					type="submit"
					disabled={isLoading}
					className="w-full rounded-xl bg-[#c10a0d] px-6 py-3.5 font-semibold text-white uppercase transition hover:bg-orange-400 active:bg-orange-600 disabled:opacity-70 disabled:cursor-not-allowed"
				>
					{isLoading ? 'Обробка платежу...' : 'Замовити зі знижкою 50%'}
				</button>

				{isSubmitSuccessful ? <p className={`text-sm ${variant === 'light' ? 'text-green-600' : 'text-green-300'}`}>Дякуємо! Ваше замовлення прийнято.</p> : null}
			</form>
		</div>
	)
}

export default Form
