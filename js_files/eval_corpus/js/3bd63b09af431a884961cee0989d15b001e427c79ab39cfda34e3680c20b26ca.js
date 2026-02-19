
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = new Int16Array(4973);
FuzzerInjectionPoint(3);
    function f7() {
FuzzerInjectionPoint(4);
        return f7;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    this.WebAssembly.instantiate(v6).then(f7, f7);
FuzzerInjectionPoint(7);
    return this;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v12 = f0();
FuzzerInjectionPoint(10);
const v13 = f0(f0, f0, v12);
FuzzerInjectionPoint(11);
f0(v13, v13, v12);
FuzzerInjectionPoint(12);