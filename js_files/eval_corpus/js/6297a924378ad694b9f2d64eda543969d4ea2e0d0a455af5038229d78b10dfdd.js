
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    a3 instanceof f2;
FuzzerInjectionPoint(3);
    const v7 = {};
FuzzerInjectionPoint(4);
    const v8 = {};
FuzzerInjectionPoint(5);
    const v9 = {};
FuzzerInjectionPoint(6);
    const v10 = {};
FuzzerInjectionPoint(7);
    Uint16Array[-2147483648] = a4;
FuzzerInjectionPoint(8);
    new Int8Array(a4);
FuzzerInjectionPoint(9);
    Symbol.name;
FuzzerInjectionPoint(10);
    const v16 = {

        get f() {
FuzzerInjectionPoint(12);
            return Uint32Array;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    const v17 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(16);
    try { v17.reduceRight(f2); } catch (e) {}
FuzzerInjectionPoint(17);
    class C20 extends Date {

        static [Uint32Array] = Date;

    }
FuzzerInjectionPoint(20);
    return f2;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f2();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(24);
f2();