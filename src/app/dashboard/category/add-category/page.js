'use client';

import { useRef } from "react";
import PageBreadcrumb from "@/components/pageBreadcrumb";
import Tinymce from "@/utils/tinymce";
import { useFormik } from "formik";
import { toast } from "sonner";

export default function Page() {
    
    const imageRef = useRef(null);
    const breadcrumbRef = useRef(null);

    const {values, handleSubmit, handleChange, setFieldValue, isSubmitting, resetForm} = useFormik({
        initialValues: {
            name: '',
            parent: '',
            status: true,
            excerpt: '',
            image: null,
            breadcrumb: null,
            metaTitle: '',
            metaDescription: '',
            description: ''
        },
        onSubmit: async (values, { resetForm, setSubmitting }) => {
            console.log(values);
            resetForm();
            toast.success("Category created successfully!");

            imageRef.current.value = '';
            breadcrumbRef.current.value = '';
         }
    });

    return (
        <>
            <PageBreadcrumb title="Add new category" subName="Category" />

            <div className="module-layout">
                <form className="card" onSubmit={handleSubmit}>
                    <div className="card-header">
                        <h2>Category details</h2>
                        <p>Fields marked with * are required.</p>
                    </div>
                    <div className="card-body">
                        <div className="row">
                            <div className="col-md-4">
                                <div className="form-group mb-4">
                                    <label className="form-label">Name*</label>
                                    <input type="text" className="form-control" name="name" value={values.name} onChange={handleChange} />
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="form-group mb-4">
                                    <label className="form-label">Parent category</label>
                                    <select name="parent" className="form-select" value={values.parent} onChange={handleChange}>
                                        <option value="">Select Category</option>
                                    </select>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="form-group">
                                    <label className="form-label">Status</label>
                                    <div className="segment">
                                        <input className="seg-input" type="radio" name="status" id="status-active" value="true" defaultChecked={values.status === true} onChange={() => setFieldValue("status", true)} />
                                        <label className="seg-label" htmlFor="status-active">Active</label>

                                        <input className="seg-input" type="radio" name="status" id="status-inactive" value="false" defaultChecked={values.status === false} onChange={() => setFieldValue("status", false)} />
                                        <label className="seg-label" htmlFor="status-inactive">Inactive</label>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="form-group mb-4">
                                    <label className="form-label">Excerpt*</label>
                                    <input type="text" className="form-control" name="excerpt" value={values.excerpt} onChange={handleChange} />
                                </div>
                            </div>
                            <div className="col-md-3">
                                <div className="form-group mb-4">
                                    <label className="form-label">Category image*</label>
                                    <input type="file" className="form-control" ref={imageRef} onChange={(e)=>setFieldValue('image', e.target.files[0])} />
                                </div>
                            </div>
                            <div className="col-md-3">
                                <div className="form-group mb-4">
                                    <label className="form-label">Category breadcrumb</label>
                                    <input type="file" className="form-control" ref={breadcrumbRef} onChange={(e)=>setFieldValue('breadcrumb', e.target.files[0])} />
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="form-group mb-4">
                                    <label className="form-label">Meta title</label>
                                    <input type="text" className="form-control" name="metaTitle" value={values.metaTitle} onChange={handleChange}  />
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="form-group mb-4">
                                    <label className="form-label">Meta Description</label>
                                    <input type="text" className="form-control" name="metaDescription" value={values.metaDescription} onChange={handleChange} />
                                </div>
                            </div>
                            <div className="col-md-12">
                                <div className="form-group">
                                    <label className="form-label">Description</label>
                                    <Tinymce height={420} value={values.description} onChange={(val) => setFieldValue("description", val)} />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="card-footer">
                        <button type="button" className="btn-reset btn" onClick={() => {
                            resetForm();
                            imageRef.current.value = '';
                            breadcrumbRef.current.value = '';
                        }}>Cancel</button>
                        <button type="submit" className="btn-save btn" disabled={isSubmitting}>{isSubmitting ? 'Submitting...' : 'Add New Category'}</button>
                    </div>
                </form>
            </div>
        </>
    )
}