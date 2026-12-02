export async function categoriesService() {
  try {
    const url = `http://localhost:5000/api/products?_page=1&_per_page=20`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("something went wrong while fetching data!");
    }

    const result = await response.json();
    // console.log(result.data);

    return result.data.sub_category_1 || result;
  } catch (error: any) {
    console.error(error.message);
    throw error;
  }
}
