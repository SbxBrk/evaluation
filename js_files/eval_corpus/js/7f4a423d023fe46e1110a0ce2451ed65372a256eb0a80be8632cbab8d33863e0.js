
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ("1184822411")[-9223372036854775807n];
FuzzerInjectionPoint(2);
const v3 = [-1000000000000.0,-134248.9545005794,-748413.8050445535,0.9746525189186103,1e-15,-6.461488739616699,-5.0,-1.7976931348623157e+308,-119308.60533180425];
FuzzerInjectionPoint(3);
function f7(a8, a9) {
FuzzerInjectionPoint(4);
    function f10(a11) {
FuzzerInjectionPoint(5);
        return 5;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    class C12 extends f10 {

        static [v2];

        static [a9] = v3;

    }
FuzzerInjectionPoint(11);
    return C12;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f7();
FuzzerInjectionPoint(14);
class C14 {

    constructor(a16, a17) {
FuzzerInjectionPoint(16);
        const t15 = this.e;
FuzzerInjectionPoint(17);
        t15(Int16Array, a17);
FuzzerInjectionPoint(18);
    }

    e = f7;

}
FuzzerInjectionPoint(21);
new C14(5, 1);