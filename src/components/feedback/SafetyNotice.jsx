export function SafetyNotice() {
  return (
    <div className="bg-blue-50 border-l-4 border-ice-blue p-4 mb-8 rounded-r-lg">
      <h3 className="font-bold text-dark-navy mb-2 flex items-center gap-2">
        <span>🛡️</span> Safe & Anonymous
      </h3>
      <p className="text-sm text-gray-700">
        You do not need to log in to use this form. We do not collect your personal details unless you provide them. To prevent spam, we use AI moderation and CAPTCHA. Serious concerns are prioritised automatically.
      </p>
    </div>
  );
}
