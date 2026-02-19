
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = new Int16Array(4973);
FuzzerInjectionPoint(3);
    function f8() {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    this.WebAssembly.instantiate(v7).then(f8, f8);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);