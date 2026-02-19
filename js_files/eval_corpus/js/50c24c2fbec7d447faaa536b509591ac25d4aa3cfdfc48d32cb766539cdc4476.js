
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    set h(a2) {
FuzzerInjectionPoint(3);
        let v3 = new WebAssembly.Memory({ initial: 4, maximum: 37230, address: 'i32' });
FuzzerInjectionPoint(4);
    }

    #o(a5) {
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v8 = Array(122);
FuzzerInjectionPoint(9);
v8.fill(C0);
FuzzerInjectionPoint(10);
const v10 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(11);
const v12 = ({ __proto__: v8, ...v10 }).toLocaleString();
FuzzerInjectionPoint(12);
function F13() {
FuzzerInjectionPoint(13);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v15 = new F13();
FuzzerInjectionPoint(16);
v15.toJSON = v12;
FuzzerInjectionPoint(17);
JSON.stringify([,,v15]);