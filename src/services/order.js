export const createOrder = async (cart) => {
    const consumerKey = 'ck_d4ef0c9d0d2dac7921d07105d2dcf140f0649369';
    const consumerSecret = 'cs_5bdbefaa7a6b7b91f77ce5fb8880f747753cba1e';
    const baseUrl = 'https://shop.marajanim.com/wp-json/wc/v3';

    const orderData = {
        payment_method: "cod",
        payment_method_title: "Cash on delivery",
        set_paid: false,
        billing: {
            first_name: "Maraj",
            last_name: "Anim",
            address_1: "Village-Marka, P.O-Harbaid",
            city: "Gazipur",
            country: "BD",
            email: "animm914@gmail.com",
            phone: "01711350209"
        },
        line_items: cart.map(item => ({
            product_id: item.id,
            quantity: item.quantity
        }))
    };

    try {
        console.log("Creating order with payload:", JSON.stringify(orderData, null, 2));

        const response = await fetch(
            `${baseUrl}/orders?consumer_key=${consumerKey}&consumer_secret=${consumerSecret}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(orderData)
            }
        );

        console.log("Order creation response status:", response.status);
        const data = await response.json();
        console.log("Order creation response data:", JSON.stringify(data, null, 2));
        return data;
    } catch (error) {
        console.error('Error creating order:', error);
        throw error;
    }
};

export const getOrders = async () => {
    const consumerKey = 'ck_d4ef0c9d0d2dac7921d07105d2dcf140f0649369';
    const consumerSecret = 'cs_5bdbefaa7a6b7b91f77ce5fb8880f747753cba1e';
    const baseUrl = 'https://shop.marajanim.com/wp-json/wc/v3';

    try {
        const response = await fetch(
            `${baseUrl}/orders?consumer_key=${consumerKey}&consumer_secret=${consumerSecret}&per_page=20`
        );
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching orders:', error);
        return [];
    }
};
