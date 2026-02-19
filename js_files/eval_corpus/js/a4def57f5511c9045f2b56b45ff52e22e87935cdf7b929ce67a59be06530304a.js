
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v2 = [536870912,4];
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        return f1;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        const v6 = new Int16Array(5);
FuzzerInjectionPoint(8);
        [v2,Float32Array,f3,v2] = v6;
FuzzerInjectionPoint(9);
        Reflect.defineProperty(Float32Array, Float32Array, v6);
FuzzerInjectionPoint(10);
    } catch(e9) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v10 = v2--;
FuzzerInjectionPoint(13);
    return v10 - v10;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);