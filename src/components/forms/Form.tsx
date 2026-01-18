import React, { createContext, useContext, useState } from 'react';
import { cn } from '../../utils/cn';

interface FormContextType {
  values: Record<string, any>;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  setValue: (name: string, value: any) => void;
  setError: (name: string, error: string) => void;
  setTouched: (name: string, touched: boolean) => void;
  handleSubmit: (callback: (values: Record<string, any>) => void) => (e: React.FormEvent) => void;
}

const FormContext = createContext<FormContextType | null>(null);

export const useForm = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useForm must be used within a Form component');
  }
  return context;
};

interface FormProps {
  onSubmit: (values: Record<string, any>) => void;
  initialValues?: Record<string, any>;
  children: React.ReactNode;
  className?: string;
}

export const Form: React.FC<FormProps> = ({
  onSubmit,
  initialValues = {},
  children,
  className,
}) => {
  const [values, setValues] = useState<Record<string, any>>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const setValue = (name: string, value: any) => {
    setValues(prev => ({ ...prev, [name]: value }));
  };

  const setError = (name: string, error: string) => {
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const setTouchedField = (name: string, isTouched: boolean) => {
    setTouched(prev => ({ ...prev, [name]: isTouched }));
  };

  const handleSubmit = (callback: (values: Record<string, any>) => void) => (e: React.FormEvent) => {
    e.preventDefault();
    callback(values);
  };

  const contextValue: FormContextType = {
    values,
    errors,
    touched,
    setValue,
    setError,
    setTouched: setTouchedField,
    handleSubmit: (callback) => handleSubmit(callback),
  };

  return (
    <FormContext.Provider value={contextValue}>
      <form onSubmit={handleSubmit(onSubmit)} className={cn('space-y-6', className)}>
        {children}
      </form>
    </FormContext.Provider>
  );
};

interface FormFieldProps {
  name: string;
  label?: string;
  required?: boolean;
  children: (props: {
    value: any;
    onChange: (value: any) => void;
    onBlur: () => void;
    error?: string;
    touched?: boolean;
  }) => React.ReactNode;
}

export const FormField: React.FC<FormFieldProps> = ({
  name,
  label,
  required = false,
  children,
}) => {
  const { values, errors, touched, setValue, setTouched } = useForm();

  const handleChange = (value: any) => {
    setValue(name, value);
  };

  const handleBlur = () => {
    setTouched(name, true);
  };

  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      {children({
        value: values[name],
        onChange: handleChange,
        onBlur: handleBlur,
        error: errors[name],
        touched: touched[name],
      })}
      {errors[name] && touched[name] && (
        <p className="text-sm text-red-600 dark:text-red-400">{errors[name]}</p>
      )}
    </div>
  );
};

interface FormActionsProps {
  children: React.ReactNode;
  className?: string;
}

export const FormActions: React.FC<FormActionsProps> = ({ children, className }) => {
  return (
    <div className={cn('flex justify-end space-x-3', className)}>
      {children}
    </div>
  );
};