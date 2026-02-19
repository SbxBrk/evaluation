
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    a2?.toString.apply;
FuzzerInjectionPoint(3);
    eval(a3);
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
    } catch(e8) {
FuzzerInjectionPoint(6);
        class C9 {

        }
FuzzerInjectionPoint(8);
        return C9;
FuzzerInjectionPoint(9);
    } finally {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v11 = Array();
FuzzerInjectionPoint(12);
    const v12 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(13);
    let v13 = 0;
FuzzerInjectionPoint(14);
    do {
FuzzerInjectionPoint(15);
        v13++;
FuzzerInjectionPoint(16);
    } while ((() => {
FuzzerInjectionPoint(17);
            const v15 = v13 < 8;
FuzzerInjectionPoint(18);
            v15 - v15;
FuzzerInjectionPoint(19);
            return v15;
FuzzerInjectionPoint(20);
        })())
FuzzerInjectionPoint(21);
    v12[3] = v12;
FuzzerInjectionPoint(22);
    const v17 = { __proto__: v11 };
FuzzerInjectionPoint(23);
    class C18 {

    }
FuzzerInjectionPoint(25);
    try { C18.n(); } catch (e) {}
FuzzerInjectionPoint(26);
    return C18;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
class C20 {

}
FuzzerInjectionPoint(30);
f1(C20);
FuzzerInjectionPoint(31);
f1();
FuzzerInjectionPoint(32);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(33);
f1();