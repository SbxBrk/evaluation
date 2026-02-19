
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v5 = a3.toString(Int8Array, a3, a3, C1);
FuzzerInjectionPoint(5);
    const v8 = new Int32Array(512);
FuzzerInjectionPoint(6);
    const v10 = v8[129];
FuzzerInjectionPoint(7);
    const v11 = [1.7822629079210675e+308];
FuzzerInjectionPoint(8);
    const v13 = [v10];
FuzzerInjectionPoint(9);
    Reflect.apply(v11.indexOf, 129, v13);
FuzzerInjectionPoint(10);
    const v16 = v5?.link;
FuzzerInjectionPoint(11);
    try { v16(); } catch (e) {}
FuzzerInjectionPoint(12);
    const v18 = v5[2];
FuzzerInjectionPoint(13);
    try { v18.valueOf(); } catch (e) {}
FuzzerInjectionPoint(14);
    return C1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f2(C1);
FuzzerInjectionPoint(17);
class C21 {

    constructor(a23, a24) {
FuzzerInjectionPoint(19);
        this.e(Int8Array);
FuzzerInjectionPoint(20);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(21);
        f2(this);
FuzzerInjectionPoint(22);
    }

    e = f2;

}
FuzzerInjectionPoint(25);
new C21();