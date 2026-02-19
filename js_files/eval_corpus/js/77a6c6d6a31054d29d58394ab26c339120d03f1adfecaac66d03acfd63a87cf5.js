
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        f1(f1, Uint16Array, a4);
FuzzerInjectionPoint(4);
    } catch(e6) {
FuzzerInjectionPoint(5);
        let v7 = new WebAssembly.Tag({parameters: ["i64", "i32", "i32", "f32", "i64", "i32", "i32"]});
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
            Uint16Array.toSorted(f1);
FuzzerInjectionPoint(8);
        } catch(e9) {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1(Uint16Array, f1, f1);
FuzzerInjectionPoint(14);