"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Checkbox, TextInput, LoadingScreen } from "@/app/components";
import { ADD_PLAN } from "@/app/utils/constants";
import fetcher from "@/app/utils/fetcher";

export default function PlanForm() {
	const [formData, setFormData] = useState({
		company: "",
		role: "",
		days: "",
		minutesPerDay: "",
		interviewTypes: {
			technical: false,
			behavioral: false,
			systemDesign: false,
		},
	});

	const [isSubmitting, setIsSubmitting] = useState(false);

	const [errors, setErrors] = useState({});

	const router = useRouter();

	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
		// Clear error when user starts typing
		if (errors[name]) {
			setErrors((prev) => ({ ...prev, [name]: "" }));
		}
	};

	const handleCheckboxChange = (e) => {
		const { name, checked } = e.target;
		setFormData((prev) => ({
			...prev,
			interviewTypes: {
				...prev.interviewTypes,
				[name]: checked,
			},
		}));
		// Clear interview types error when any checkbox is selected
		if (errors.interviewTypes) {
			setErrors((prev) => ({ ...prev, interviewTypes: "" }));
		}
	};

	const validateForm = () => {
		const newErrors = {};

		if (!formData.company.trim()) {
			newErrors.company = "Company name is required";
		}

		if (!formData.role.trim()) {
			newErrors.role = "Role is required";
		}

		if (!formData.days || formData.days < 1) {
			newErrors.days = "Please enter at least 1 day";
		} else if (formData.days > 365) {
			newErrors.days = "Days cannot exceed 365";
		}

		if (!formData.minutesPerDay || formData.minutesPerDay < 15) {
			newErrors.minutesPerDay = "Please enter at least 15 minutes";
		} else if (formData.minutesPerDay > 480) {
			newErrors.minutesPerDay = "Minutes cannot exceed 480 (8 hours)";
		}

		const hasSelectedType = Object.values(formData.interviewTypes).some(
			(value) => value
		);
		if (!hasSelectedType) {
			newErrors.interviewTypes = "Select at least one interview type";
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!validateForm()) {
			return;
		}

		const data = {
			company: formData.company.trim(),
			role: formData.role.trim(),
			days: parseInt(formData.days, 10),
			minutesPerDay: parseInt(formData.minutesPerDay, 10),
			types: formData.interviewTypes,
		};

		setIsSubmitting(true);

		try {
			const response = await fetcher(ADD_PLAN(data));
			if (response && response.data) {
				console.log(response.data);
				const newPlan = response.data.addPlan;
				router.push(`/plan/${newPlan.id}`);
				return;
			}

			// If we get here, something didn't go as expected
			console.error("Unexpected response creating plan:", response);
			setErrors((prev) => ({
				...prev,
				submit: "Failed to create plan. Please try again.",
			}));
		} catch (err) {
			console.error("Error creating plan:", err);
			setErrors((prev) => ({
				...prev,
				submit: "Network error. Please try again.",
			}));
		} finally {
			setIsSubmitting(false);
		}
	};

	const selectedTypes = Object.entries(formData.interviewTypes)
		.filter(([, v]) => v)
		.map(([k]) => {
			if (k === "technical") return "Technical";
			if (k === "behavioral") return "Behavioral";
			if (k === "systemDesign") return "System Design";
			return k;
		});

	return (
		<form
			onSubmit={handleSubmit}
			className="flex w-full flex-col gap-6"
			noValidate
		>
			{isSubmitting && (
				<LoadingScreen
					company={formData.company || "your company"}
					role={formData.role || ""}
					days={formData.days || ""}
					types={selectedTypes}
				/>
			)}
			<fieldset className="flex flex-col gap-4" disabled={isSubmitting}>
				<legend className="mb-4 text-2xl font-semibold">
					Create a new plan
				</legend>

				{/* Company Input */}
				<TextInput
					id="company"
					name="company"
					label="Company"
					type="text"
					value={formData.company}
					onChange={handleInputChange}
					error={errors.company}
					placeholder="e.g., Google, Amazon, Meta"
					required
				/>

				{/* Role Input */}
				<TextInput
					id="role"
					name="role"
					label="Role"
					type="text"
					value={formData.role}
					onChange={handleInputChange}
					error={errors.role}
					placeholder="e.g., Software Engineer, SWE I, Senior Engineer"
					required
				/>

				{/* Days Input */}
				<TextInput
					id="days"
					name="days"
					label="Days Until Interview"
					type="number"
					min="1"
					max="365"
					value={formData.days}
					onChange={handleInputChange}
					error={errors.days}
					placeholder="e.g., 14"
					required
				/>

				{/* Minutes Per Day Input */}
				<TextInput
					id="minutesPerDay"
					name="minutesPerDay"
					label="Minutes Per Day"
					type="number"
					min="15"
					max="480"
					value={formData.minutesPerDay}
					onChange={handleInputChange}
					error={errors.minutesPerDay}
					placeholder="e.g., 60, 120"
					required
				/>

				{/* Interview Types Checkboxes */}
				<fieldset className="flex flex-col gap-2">
					<legend className="font-medium">Interview Types</legend>
					<div
						className="flex flex-col gap-2 sm:flex-row sm:gap-4"
						role="group"
						aria-required="true"
						aria-invalid={errors.interviewTypes ? "true" : "false"}
						aria-describedby={
							errors.interviewTypes ? "interview-types-error" : undefined
						}
						aria-label="Interview type selection"
					>
						<Checkbox
							name="technical"
							id="technical"
							checked={formData.interviewTypes.technical}
							onChange={handleCheckboxChange}
							label="Technical (DS&A)"
							className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
							variant="form"
						/>

						<Checkbox
							name="behavioral"
							id="behavioral"
							checked={formData.interviewTypes.behavioral}
							onChange={handleCheckboxChange}
							label="Behavioral"
							className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
							variant="form"
						/>

						<Checkbox
							name="systemDesign"
							id="systemDesign"
							checked={formData.interviewTypes.systemDesign}
							onChange={handleCheckboxChange}
							label="System Design"
							className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
							variant="form"
						/>
					</div>
					{errors.interviewTypes && (
						<span
							id="interview-types-error"
							className="text-sm text-red-600"
							role="alert"
						>
							{errors.interviewTypes}
						</span>
					)}
				</fieldset>
			</fieldset>

			{/* Submit Error Message */}
			{errors.submit && (
				<div
					className="rounded-md border border-red-300 bg-red-50 p-4 text-red-800"
					role="alert"
					aria-live="polite"
					aria-atomic="true"
				>
					<p className="font-medium">{errors.submit}</p>
				</div>
			)}

			{/* Submit Button */}
			<button
				type="submit"
				disabled={isSubmitting}
				className="rounded-md bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-400"
				aria-busy={isSubmitting}
			>
				{isSubmitting ? "Creating Plan..." : "Create Plan"}
			</button>
		</form>
	);
}
