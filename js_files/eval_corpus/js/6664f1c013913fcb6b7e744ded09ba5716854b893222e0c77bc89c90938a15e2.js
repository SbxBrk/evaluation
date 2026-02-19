
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [5.0,-1e-15,-297.3708276272198,4.0,0.5256854238630876,-1000000000000.0,NaN,-1.7976931348623157e+308];
FuzzerInjectionPoint(2);
const v2 = { __proto__: v1 };
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v6 = new ArrayBuffer(6);
FuzzerInjectionPoint(5);
    const v8 = new DataView(v6);
FuzzerInjectionPoint(6);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(7);
        ({ value: v8 }).value.getInt8();
FuzzerInjectionPoint(8);
        return v1;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f9();
FuzzerInjectionPoint(11);
    return f9(v1, 6, f9);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);