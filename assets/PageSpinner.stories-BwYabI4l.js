import{j as a}from"./jsx-runtime-u17CrQMm.js";import"./iframe-DK2TpSPm.js";import"./preload-helper-PPVm8Dsz.js";const c="_wrapper_1h7f8_2",p="_planetContainer_1h7f8_9",d="_small_1h7f8_18",m="_planet_1h7f8_9",u="_ringBack_1h7f8_22",_="_ringFront_1h7f8_23",g="_large_1h7f8_56",f="_planetPulse_1h7f8_1",h="_ringRotationBack_1h7f8_1",v="_ringRotationFront_1h7f8_1",x="_subtext_1h7f8_132",y="_shiningText_1h7f8_1",e={wrapper:c,planetContainer:p,small:d,planet:m,ringBack:u,ringFront:_,default:"_default_1h7f8_37",large:g,planetPulse:f,ringRotationBack:h,ringRotationFront:v,subtext:x,shiningText:y},i=({size:s=50,variant:l="default"})=>{const o=Math.floor(s*1.8);return a.jsxs("div",{className:e.wrapper,children:[a.jsxs("div",{className:`${e.planetContainer} ${e[l]}`,style:{width:o,height:o},children:[a.jsx("div",{className:e.planet,style:{width:s,height:s}}),a.jsx("div",{className:e.ringFront})]}),a.jsx("p",{className:e.subtext,children:"Ищем по всем планетам ради вас"})]})};i.__docgenInfo={description:"",methods:[],displayName:"PageSpinner",props:{size:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"50",computed:!1}},variant:{required:!1,tsType:{name:"union",raw:"'small' | 'default' | 'large'",elements:[{name:"literal",value:"'small'"},{name:"literal",value:"'default'"},{name:"literal",value:"'large'"}]},description:"",defaultValue:{value:"'default'",computed:!1}}}};const F={title:"Components/PageSpinner",component:i,parameters:{layout:"centered"},tags:["autodocs"]},n={args:{size:60,variant:"small"},parameters:{docs:{description:{story:"Маленький спиннер с фиолетово-пурпурным градиентом"}}}},t={args:{size:80,variant:"default"},parameters:{docs:{description:{story:"Средний спиннер с красно-оранжевым градиентом"}}}},r={args:{size:100,variant:"large"},parameters:{docs:{description:{story:"Большой спиннер с розово-персиковым градиентом"}}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    size: 60,
    variant: 'small'
  },
  parameters: {
    docs: {
      description: {
        story: 'Маленький спиннер с фиолетово-пурпурным градиентом'
      }
    }
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    size: 80,
    variant: 'default'
  },
  parameters: {
    docs: {
      description: {
        story: 'Средний спиннер с красно-оранжевым градиентом'
      }
    }
  }
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    size: 100,
    variant: 'large'
  },
  parameters: {
    docs: {
      description: {
        story: 'Большой спиннер с розово-персиковым градиентом'
      }
    }
  }
}`,...r.parameters?.docs?.source}}};const R=["Small","Default","Large"];export{t as Default,r as Large,n as Small,R as __namedExportsOrder,F as default};
