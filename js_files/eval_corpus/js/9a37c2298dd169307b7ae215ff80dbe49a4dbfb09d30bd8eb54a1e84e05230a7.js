
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        const v4 = v2[v3];
FuzzerInjectionPoint(5);
        v4 | v4;
FuzzerInjectionPoint(6);
        const v6 = v4 <= v4;
FuzzerInjectionPoint(7);
        function f8(a9, a10, a11) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        v2 ** undefined;
FuzzerInjectionPoint(10);
        v6 || v6;
FuzzerInjectionPoint(11);
        let v14 = new WebAssembly.Tag({parameters: ["i32", "i32", "f32", "f64", "i64", "f64", "i32", "f64"]});
FuzzerInjectionPoint(12);
        v3 = 268435440;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return v2;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);