import { CreateUserParams, GetMenuParams, SignInParams } from "@/type";
import { Account, Avatars, Client, Databases, ID, Query, Storage } from "react-native-appwrite";


export const appwriteConfig: any = {
    endpoint:process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT,
    projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID,
    platform: "com.isuus.mobiles",
    databaseId:"69ec7f5d002dda3284bf",
    userCollectionId: 'user',
    bucketId: "69c08d280033766fb402",
    menuCustomizationsCollectionId: "menu_customizations",
    menuCollectionId: "menu",
    customizationsCollectionId: "customizations",
    categoriesCollectionId: "categories"
}

const client = new Client();

client
    .setEndpoint(appwriteConfig.endpoint)
    .setProject(appwriteConfig.projectId)
    .setPlatform(appwriteConfig.platform)

export const account = new Account(client)
export const databases = new Databases(client)
export const avatars = new Avatars(client)
export const storage = new Storage(client)

export const createUser = async ({email, password, name}:CreateUserParams)=> {
    try {
         const newAccount = await account.create(ID.unique(), email, password, name)
         if(!newAccount) throw Error;

         await signIn({ email, password });

        const avatarUrl = avatars.getInitialsURL(name);

        return await databases.createDocument(
            appwriteConfig.databaseId,
            appwriteConfig.userCollectionId,
            ID.unique(),
            { email, name, accountId: newAccount.$id, avatar: avatarUrl }
        );

    }
    catch(error) {
        throw new Error(error as string)
    }

}

export const signIn = async ({ email, password }: SignInParams) => {
    try {
        const session = await account.createEmailPasswordSession(email, password);
    } catch (e) {
        throw new Error(e as string);
    }

}

export const getCurrentUser = async () => {
    try {
        const currentAccount = await account.get();
        if(!currentAccount) throw Error;

        const currentUser = await databases.listDocuments(
            appwriteConfig.databaseId,
            appwriteConfig.userCollectionId,
            [Query.equal('accountId', currentAccount.$id)]
        )

        if(!currentUser) throw Error;

        return currentUser.documents[0];
    } catch (e) {
        console.log(e);
        throw new Error(e as string);
    }
}

export const getMenu = async ({ category, query }: GetMenuParams) => {
    const items = [
        { $id: '1', name: 'Бургер Комбо',       price: 2490, image_url: require('@/assets/images/burger-one.png'),       categories: 'fastfood' },
        { $id: '2', name: 'Буритто Имбито',      price: 1490, image_url: require('@/assets/images/buritto.png'),          categories: 'fastfood' },
        { $id: '3', name: 'Картошечка Фри',      price: 890,  image_url: require('@/assets/images/fries.png'),            categories: 'sides' },
        { $id: '4', name: 'Сырные палочки',      price: 990,  image_url: require('@/assets/images/mozarella-sticks.png'), categories: 'sides' },
        { $id: '5', name: 'Пиццерито',           price: 1890, image_url: require('@/assets/images/pizza-one.png'),        categories: 'pizza' },
    ];

    let result = items;
    if (category) result = result.filter(i => i.categories === category);
    if (query) result = result.filter(i => i.name.toLowerCase().includes(query.toLowerCase()));

    return result;
}

export const getCategories = async (_params?: Record<string, string | number>) => {
    return [
        { $id: '1', name: 'FastFood',  value: 'fastfood' },
        { $id: '2', name: 'Sides',     value: 'sides' },
        { $id: '3', name: 'Pizza',     value: 'pizza' },
    ];
}