
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C1 {

    }
FuzzerInjectionPoint(4);
    new C1();
FuzzerInjectionPoint(5);
    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
/(?:a*)+/dsiy;
FuzzerInjectionPoint(9);
const v16 = new SharedArrayBuffer(862, {});
FuzzerInjectionPoint(10);
const v18 = new DataView(v16);
FuzzerInjectionPoint(11);
v18.getUint8();