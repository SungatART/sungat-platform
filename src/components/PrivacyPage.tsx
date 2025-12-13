export function PrivacyPage() {
    return (
        <div className="pt-24 min-h-screen bg-gray-50 pb-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-8 md:p-12 rounded-2xl shadow-sm">
                <h1 className="text-3xl md:text-4xl font-bold mb-8 font-montserrat text-gray-900 border-b pb-4">
                    Privacy Policy
                </h1>

                <div className="prose prose-blue max-w-none text-gray-600">
                    <p className="mb-6">
                        Last updated: December 13, 2025
                    </p>

                    <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">1. Introduction</h2>
                    <p className="mb-4">
                        Welcome to Sungat ("we," "our," or "us"). We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about this privacy notice, or our practices with regards to your personal information, please contact us at privacy@sungat.art.
                    </p>

                    <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">2. Information We Collect</h2>
                    <p className="mb-4">
                        We collect personal information that you voluntarily provide to us when you register on the Services, express an interest in obtaining information about us or our products and services, when you participate in activities on the Services, or otherwise when you contact us.
                    </p>
                    <ul className="list-disc pl-6 mb-4 space-y-2">
                        <li>Personal Data: Name, email address, phone number, etc.</li>
                        <li>Profile Data: Professional experience, portfolio images, skills, etc.</li>
                        <li>Usage Data: Information about how you use our website.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">3. How We Use Your Information</h2>
                    <p className="mb-4">
                        We use personal information collected via our Services for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.
                    </p>
                    <ul className="list-disc pl-6 mb-4 space-y-2">
                        <li>To facilitate account creation and logon process.</li>
                        <li>To post testimonials.</li>
                        <li>To request feedback.</li>
                        <li>To enable user-to-user communications.</li>
                        <li>To manage user accounts.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">4. Sharing Your Information</h2>
                    <p className="mb-4">
                        We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations.
                    </p>

                    <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">5. Contact Us</h2>
                    <p className="mb-4">
                        If you have questions or comments about this policy, you may email us at privacy@sungat.art or by post to:
                    </p>
                    <address className="not-italic bg-gray-50 p-4 rounded-lg border border-gray-200">
                        Sungat Platform<br />
                        G8 Ground Floor, Al Mariam Arcade<br />
                        Soldier Bazaar, Karachi<br />
                        Pakistan
                    </address>
                </div>
            </div>
        </div>
    );
}
