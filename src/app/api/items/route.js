import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const filePath = path.join(process.cwd(), "data", "items.json");

export async function GET() {
  try {
    const jsonData = await fs.readFile(filePath, "utf8");
    return NextResponse.json(JSON.parse(jsonData));
  } catch (error) {
    return NextResponse.json({ error: "Data fetch failed" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const newItem = await request.json();
    const jsonData = await fs.readFile(filePath, "utf8");
    const items = JSON.parse(jsonData);

    const updatedItems = [...items, { ...newItem, id: Date.now().toString() }];

    await fs.writeFile(filePath, JSON.stringify(updatedItems, null, 2));
    return NextResponse.json(
      { message: "Item added successfully!" },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json({ error: "Failed to add item" }, { status: 500 });
  }
}
