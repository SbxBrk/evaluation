
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 10; i3; i3--) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v11 = new Float64Array(1621);
FuzzerInjectionPoint(4);
const v13 = constructor();
FuzzerInjectionPoint(5);
v13.performance.measureMemory();
FuzzerInjectionPoint(6);
function f16() {
FuzzerInjectionPoint(7);
    let v17 = new WebAssembly.Tag({parameters: ["i32", "f32", "i32", "i64", "i32", "f64", "i64", "i64"]});
FuzzerInjectionPoint(8);
    return v13;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f16();
FuzzerInjectionPoint(11);
v11.join(v11);
FuzzerInjectionPoint(12);