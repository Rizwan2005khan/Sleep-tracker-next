'use server';

import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";

async function getBestWorstSleep(): Promise<{
    bestSleep?: number;
    worstSleep?: number;
    error?: string;
}> {
    const { userId } = await auth();

    if(!userId){
        return { error: 'User not found'};
    }

    try{
        // fetch all records for the authenticated user
     const records = await db.record.findMany({
        where: { userId },
        select: { amount: true} // fetch only amount
     });

     if(!records || records.length === 0){
        return { bestSleep: 0, worstSleep: 0};
     }

     const amounts = records.map((record) => record.amount);

     // calculate best and worst sleep amounts
     const bestSleep = Math.max(...amounts);
     const worstSleep = Math.min(...amounts)

     return { bestSleep, worstSleep}
    } catch (error) {
        console.error('Error fetching sleep amounts:', error);
        return { error: 'Database error'};
    }
}

export default getBestWorstSleep;