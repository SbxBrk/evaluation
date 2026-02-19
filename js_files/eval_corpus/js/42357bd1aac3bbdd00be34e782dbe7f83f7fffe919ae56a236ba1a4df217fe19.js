
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = new Int16Array(4973);
FuzzerInjectionPoint(3);
    function f7() {
FuzzerInjectionPoint(4);
        return 4973;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    this.WebAssembly.instantiate(v6).then(Int16Array, f7);
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v12 = f0();
FuzzerInjectionPoint(10);
f0(v12, v12, v12);
FuzzerInjectionPoint(11);