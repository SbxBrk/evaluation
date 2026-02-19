
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /\ud808\udf45*/mdi.dotAll;
FuzzerInjectionPoint(2);
let v2 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(3);
function F3() {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    this.b = 268435456;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C6 extends F3 {

}
FuzzerInjectionPoint(9);
const v7 = new C6();
FuzzerInjectionPoint(10);
v7.toJSON = v1;
FuzzerInjectionPoint(11);
JSON.toJSON = v7;
FuzzerInjectionPoint(12);
JSON.parse(JSON.stringify(JSON));