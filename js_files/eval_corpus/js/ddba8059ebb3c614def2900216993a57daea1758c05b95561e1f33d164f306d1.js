
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = {};
FuzzerInjectionPoint(3);
    return a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
        a9.g = a9;
FuzzerInjectionPoint(8);
        return f4;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f8(f8);
FuzzerInjectionPoint(11);
    f8(f8);
FuzzerInjectionPoint(12);
    delete Uint16Array[gc];
FuzzerInjectionPoint(13);
    new Int8Array(a6, a5, a5);
FuzzerInjectionPoint(14);
    const v20 = new Uint16Array(f0);
FuzzerInjectionPoint(15);
    Symbol.name;
FuzzerInjectionPoint(16);
    v20[Symbol.isConcatSpreadable] = 12;
FuzzerInjectionPoint(17);
    const v24 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(18);
    try { v24.reduceRight(f0); } catch (e) {}
FuzzerInjectionPoint(19);
    f0.c;
FuzzerInjectionPoint(20);
    class C28 extends Date {

    }
FuzzerInjectionPoint(22);
    new C28(C28);
FuzzerInjectionPoint(23);
    Date(-1500104204, Date);
FuzzerInjectionPoint(24);
    ([53896,2,16,536870887,2146392764,4294967297,-4294967295]).concat();
FuzzerInjectionPoint(25);
    return -1500104204;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f4(f0, f0, f4);
FuzzerInjectionPoint(28);
f4();
FuzzerInjectionPoint(29);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(30);
f4();