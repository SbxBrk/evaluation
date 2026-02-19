
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array(Int32Array);
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        this.console.trace();
FuzzerInjectionPoint(5);
        return f3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f3(Int32Array);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v1, "toString", { enumerable: true, value: f2 });
FuzzerInjectionPoint(10);
v1[3] = v1;
FuzzerInjectionPoint(11);