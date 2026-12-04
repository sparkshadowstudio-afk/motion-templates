import { ControlGroup, ControlPanel, defineComponent, defineComposition, field } from '@motionharness/sdk';
import { AssembleThenTypeFlyin } from './Assemble';

const component = defineComponent({
  id: 'product-reveal',
  parameters: {
    title: field.text({label:'标题第一行', default:'Frame motion.'}),
    secondLine: field.text({label:'标题第二行', default:'Craft the '}),
    accent: field.text({label:'金色强调词', default:'shot.'}),
    detail: field.text({label:'一句说明', default:'Cinematic product videos, crafted by your agent.'}),
    cta: field.text({label:'主按钮', default:'Make a promo'}),
  },
  controls: {
    copy: {
      label:'产品文案',
      placement:'standard',
      parameters:['title','secondLine','accent','detail','cta'],
      component({instanceId,renderField}) {
        const root = {$instance:instanceId};
        return <ControlPanel><ControlGroup label="文案" defaultOpen>
          {renderField(root,'title')}{renderField(root,'secondLine')}{renderField(root,'accent')}
          {renderField(root,'detail')}{renderField(root,'cta')}
        </ControlGroup></ControlPanel>;
      },
    },
  },
  component: AssembleThenTypeFlyin,
});

export default defineComposition({id:'shotcraft-assemble',component,width:1920,height:1080,duration:5.6,fps:30});
