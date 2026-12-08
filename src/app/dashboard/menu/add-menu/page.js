'use client';

import PageBreadcrumb from "@/components/pageBreadcrumb";
import { useFormik } from "formik";
import { toast } from "sonner";

export default function Page() {

    const { values, handleSubmit, handleChange, setFieldValue, isSubmitting, resetForm  } = useFormik({
        initialValues: {
            menuName: '',
            parent: '',
            menuLink: '',
            order: '',
            openIn: '',
            status: true
        },
        onSubmit: async (values, { resetForm, setSubmitting }) => {
            console.log(values);
            resetForm();
            toast.success("Menu created successfully!");
        }
    });

    return (
        <>
            <PageBreadcrumb title="Add new menu" subName="Manage Menu" />

            <div className="module-layout">
                <form className="card" onSubmit={handleSubmit}>
                    <div className="card-header">
                        <h2>Menu details</h2>
                        <p>Fields marked with * are required.</p>
                    </div>
                    <div className="card-body">
                        <div className="row">
                            <div className="col-md-4">
                                <div className="form-group mb-4">
                                    <label className="form-label">Menu Name*</label>
                                    <input type="text" className="form-control" name="menuName" value={values.menuName} onChange={handleChange} />
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="form-group mb-4">
                                    <label className="form-label">Parent Menu</label>
                                    <select name="parent" className="form-select" value={values.parent} onChange={handleChange}>
                                        <option value="">Select Parent Menu</option>
                                    </select>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="form-group mb-4">
                                    <label className="form-label">Menu link</label>
                                    <input className="form-control" type="text" name="menuLink" value={values.menuLink} onChange={handleChange} />
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="form-group">
                                    <label className="form-label">Order</label>
                                    <input className="form-control" type="text" name="order" value={values.order} onChange={handleChange} />
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="form-group">
                                    <label className="form-label">Open In</label>
                                    <select name="openIn" className="form-select" value={values.openIn} onChange={handleChange}>
                                        <option value="_self">Same Window</option>
                                        <option value="_blank">New Window (New Tab)</option>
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
                        </div>
                    </div>
                    <div className="card-footer">
                        <button type="button" className="btn-reset btn" onClick={resetForm}>Cancel</button>
                        <button type="submit" className="btn-save btn" disabled={isSubmitting}>{isSubmitting ? 'Submitting...' : 'Add New Menu'}</button>
                    </div>
                </form>
            </div>
        </>
    )
}