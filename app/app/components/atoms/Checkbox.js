export default function Checkbox({
	name,
	id,
	checked,
	onChange,
	label,
	className,
	variant // 'form' or 'task'
}) {
	return (
		<label className="flex items-center gap-2 cursor-pointer">
			<input
				type="checkbox"
				id={id}
				name={name}
				checked={checked}
				onChange={onChange}
				className={className}
				aria-checked={checked}
				aria-label={label}
			/>
			{variant === "form" ? (
				<span>{label}</span>
			) : (
				<span className="sr-only">{label}</span>
			)}
		</label>
	);
}
