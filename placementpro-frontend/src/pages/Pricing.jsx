import { useEffect, useState } from "react";

import { getCurrentUser } from "@/api/user.api";

import usePayment from "@/hooks/usePayment";

import PricingCard from "@/components/pricing/PricingCard";

export default function Pricing() {

    const { startPayment } = usePayment();

    const [user,setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{

        async function load(){
            try {
                const data = await getCurrentUser();
                setUser(data.user);
            } catch (error) {
                console.error("Failed to fetch user:", error);
            } finally {
                setLoading(false);
            }
        }

        load();

    },[]);

    const isPro =
        user?.subscription?.plan==="pro" &&
        user?.subscription?.status==="active";

    if (loading) {
        return (
            <div className="max-w-6xl mx-auto py-20 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    return(

        <div className="max-w-6xl mx-auto py-20">

            <h1 className="text-5xl font-bold text-center">

                Pricing

            </h1>

            {isPro && (

                <div className="bg-green-100 border border-green-300 rounded-xl p-4 mt-8 text-center">

                    <h2 className="font-bold text-green-700">

                        👑 You are already a Pro member

                    </h2>

                    <p>

                        Valid till {

                            new Date(

                                user.subscription.expiryDate

                            ).toLocaleDateString()

                        }

                    </p>

                </div>

            )}

            <div className="grid md:grid-cols-2 gap-8 mt-10">

                <PricingCard

                    title="Monthly"

                    price={199}

                    disabled={isPro}

                    onClick={()=>startPayment("monthly")}

                    features={[

                        "Unlimited Resume Analysis",

                        "Unlimited Mock Interviews",

                        "Unlimited AI Feedback",

                        "Priority Support"

                    ]}

                />

                <PricingCard

                    title="Yearly"

                    price={1499}

                    disabled={isPro}

                    onClick={()=>startPayment("yearly")}

                    features={[

                        "Everything in Monthly",

                        "Save ₹889"

                    ]}

                />

            </div>

        </div>

    )

}