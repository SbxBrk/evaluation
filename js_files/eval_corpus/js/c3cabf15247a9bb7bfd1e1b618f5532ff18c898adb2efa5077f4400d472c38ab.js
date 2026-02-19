
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    a4[16] = C1;
FuzzerInjectionPoint(6);
    a5.toString = f3;
FuzzerInjectionPoint(7);
    a4.g = a4;
FuzzerInjectionPoint(8);
    let v6;
FuzzerInjectionPoint(9);
    try { v6 = a5.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(10);
    function f7(a8, a9) {
FuzzerInjectionPoint(11);
        return a9;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    class C11 {

        o(a13) {
FuzzerInjectionPoint(15);
            this[Symbol.toPrimitive] = Array;
FuzzerInjectionPoint(16);
            a13.toString = Symbol;
FuzzerInjectionPoint(17);
            const t16 = "name";
FuzzerInjectionPoint(18);
            t16[this] **= a13;
FuzzerInjectionPoint(19);
        }

    }
FuzzerInjectionPoint(21);
    const v16 = new C11();
FuzzerInjectionPoint(22);
    v16.toString = f7;
FuzzerInjectionPoint(23);
    try { v16.o(f7); } catch (e) {}
FuzzerInjectionPoint(24);
    try { v6.isWellFormed(f3); } catch (e) {}
FuzzerInjectionPoint(25);
    return {};
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const v20 = f3(C1, v2);
FuzzerInjectionPoint(28);
class C21 {

    constructor(a23, a24) {
FuzzerInjectionPoint(30);
        this.e(a23, this);
FuzzerInjectionPoint(31);
        f3(this, v20);
FuzzerInjectionPoint(32);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(33);
    }

    e = f3;

}
FuzzerInjectionPoint(36);
new C21(f3);
FuzzerInjectionPoint(37);
new C21(v2);
FuzzerInjectionPoint(38);
new C21(v20);