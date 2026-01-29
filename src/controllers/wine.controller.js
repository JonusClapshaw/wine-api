import * as wineService from "../services/wine.service.js";

export const getAllWines = (req, res) => {
    const wines = wineService.getAll();

    res.status(200).json({
        message: "Wines retrieved successfully.",
        data: wines
    });
};

export const getWineByID = (req, res) => {
    const id = Number(req.params.id);

    const wine = wineService.getById(id);

    if(!wine) {
        return res.status(404).json({
            message: `Wine with id ${id} not found`,
            data: null
        });
    }

    res.status(200).json({
        message: "Wine found.",
        data: wine
    })

    return null;
};

export const createWine = (req, res) => {
    const { name, year } = req.body;

    if(!name || !year) {
        return res.status(400).json({
            message: "wine name and year required",
            data: null
        });
    }

    const newWine = wineService.create({ name, year });

    res.status(201).json({
        message: "Wine created successfully",
        data: newWine
    });

    return newWine;
};

export const updateWine = (req, res) => {
    const id = Number(req.params.id);
    const { name, year } = req.body;

    if(!name || !year) {
        return res.status(400).json({
            message: "PUT requires both name and year.",
            data: null
        });
    }

    const updatedWine = wineService.update(id, { name, year });

    if(!updatedWine) {
        return res.status(404).json({
            message: `Wine with id ${id} not found`,
            data: null
        });
    }

    res.status(200).json({
        message: "Wine updated successfully.",
        data: updatedWine
    });

    return updatedWine;
};

export const deleteWine = (req, res) => {
    const id = Number(req.params.id);

    const deleted = wineService.remove(id);

    if(!deleted) {
        return res.status(404).json({
            message: `Wine with id ${id} not found.`,
            data: null
        });
    }

    res.status(200).json({
        message: "Wine deleted successfully.",
        data: null
    });

    return deleted;
};