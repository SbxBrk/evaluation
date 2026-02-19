
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = new WebAssembly.Memory({ initial: 9, maximum: 14699, address: 'i32' });
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    a6--;
FuzzerInjectionPoint(4);
    const v8 = a6++;
FuzzerInjectionPoint(5);
    v8 & v8;
FuzzerInjectionPoint(6);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(7);
        return a13;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    Reflect.isExtensible(f10);
FuzzerInjectionPoint(10);
    const v16 = v8 >>> v8;
FuzzerInjectionPoint(11);
    v16 - v16;
FuzzerInjectionPoint(12);
    return v2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
f3("toString", undefined, v2);
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);