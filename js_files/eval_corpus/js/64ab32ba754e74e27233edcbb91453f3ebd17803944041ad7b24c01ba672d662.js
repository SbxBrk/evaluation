
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v4 = [2,10,4294967295,15,4294967295,2147483649,2147483648];
FuzzerInjectionPoint(4);
class C6 extends f0 {

    #h = v4;

    get h() {
FuzzerInjectionPoint(7);
    }

    toString(a15, a16, a17) {
FuzzerInjectionPoint(9);
        while (0) {
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C6();
FuzzerInjectionPoint(14);
try {
FuzzerInjectionPoint(15);
    function f29() {
FuzzerInjectionPoint(16);
        return -43;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    function f30() {
FuzzerInjectionPoint(19);
        return -43;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
} catch(e31) {
FuzzerInjectionPoint(22);
}