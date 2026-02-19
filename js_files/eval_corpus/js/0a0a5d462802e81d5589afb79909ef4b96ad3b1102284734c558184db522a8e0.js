
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4.0,NaN,70.33110770527901,767200.767634711];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        const v6 = new Int32Array(v0);
FuzzerInjectionPoint(5);
        v6["sort"]();
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(Uint8Array, "toString", { configurable: true, get: f2 });
FuzzerInjectionPoint(10);
++Uint8Array;
FuzzerInjectionPoint(11);