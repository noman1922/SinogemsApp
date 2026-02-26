export const getProducts = async (page = 1, perPage = 10, categoryId = null, search = '') => {
    const consumerKey = 'ck_d4ef0c9d0d2dac7921d07105d2dcf140f0649369';
    const consumerSecret = 'cs_5bdbefaa7a6b7b91f77ce5fb8880f747753cba1e';
    const baseUrl = 'https://shop.marajanim.com/wp-json/wc/v3';

    try {
        let url = `${baseUrl}/products?consumer_key=${consumerKey}&consumer_secret=${consumerSecret}&per_page=${perPage}&page=${page}`;
        if (categoryId) {
            url += `&category=${categoryId}`;
        }
        if (search) {
            url += `&search=${encodeURIComponent(search)}`;
        }
        const response = await fetch(url);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
};
