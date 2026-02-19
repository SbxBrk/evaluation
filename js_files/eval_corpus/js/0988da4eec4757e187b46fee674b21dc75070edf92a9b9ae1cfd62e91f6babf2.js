
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        class C2 {

        }
FuzzerInjectionPoint(5);
        const v4 = C2.__proto__;
FuzzerInjectionPoint(6);
        v4.d = v4;
FuzzerInjectionPoint(7);
        v4.e = 9;
FuzzerInjectionPoint(8);
        return f0;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    class C5 extends f1 {

    }
FuzzerInjectionPoint(12);
    new C5();
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
class C7 extends f0 {

}
FuzzerInjectionPoint(17);
new C7();
FuzzerInjectionPoint(18);
class C9 {

}
FuzzerInjectionPoint(20);
for (const v10 in C9) {
FuzzerInjectionPoint(21);
}