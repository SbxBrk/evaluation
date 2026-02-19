
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    let v10 = undefined;
FuzzerInjectionPoint(7);
    v10 = f5;
FuzzerInjectionPoint(8);
    new Int8Array(a7);
FuzzerInjectionPoint(9);
    Symbol.name;
FuzzerInjectionPoint(10);
    const v18 = {

        get f() {
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    Uint16Array[Uint32Array] = 12;
FuzzerInjectionPoint(15);
    const v19 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(16);
    try { v19.reduceRight(v10); } catch (e) {}
FuzzerInjectionPoint(17);
    class C22 extends Date {

        static [Uint32Array] = Date;

    }
FuzzerInjectionPoint(20);
    new C22();
FuzzerInjectionPoint(21);
    [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(22);
    return -1500104204;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f5();
FuzzerInjectionPoint(25);
f5();
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(27);
f5();