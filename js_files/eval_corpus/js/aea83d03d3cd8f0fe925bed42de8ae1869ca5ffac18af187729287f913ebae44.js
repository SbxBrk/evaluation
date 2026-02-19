
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/2a\sc6+/vgi;
FuzzerInjectionPoint(2);
let v17 = new WebAssembly.Global({ value: "f32", mutable: false }, 2.0);
FuzzerInjectionPoint(3);
class C20 {

    o(a22) {
FuzzerInjectionPoint(5);
        const t4 = "name";
FuzzerInjectionPoint(6);
        t4[this] **= a22;
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v23 = new C20();
FuzzerInjectionPoint(10);
try { v23.o(v17); } catch (e) {}