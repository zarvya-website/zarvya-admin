import { Editor } from '@tinymce/tinymce-react';

export default function Tinymce({value, onChange, height}) {

    const apiKey = process.env.NEXT_PUBLIC_TINYMCE_API_KEY;

    return (
        <Editor
            apiKey={apiKey}
            value={value}
            init={{
                height: height,
                plugins: ['advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview', 'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen', 'insertdatetime', 'media', 'table', 'help', 'wordcount'],
                toolbar: 'undo redo | blocks | ' +
                    'bold italic backcolor | alignleft aligncenter ' +
                    'alignright alignjustify | bullist numlist outdent indent | ' +
                    'removeformat | help',
                content_style: 'body { font-size:14px; font-weight: 400; letter-spacing: 0.6px; }'
            }}
            onEditorChange={(content) => onChange(content)}
      />
    )

}