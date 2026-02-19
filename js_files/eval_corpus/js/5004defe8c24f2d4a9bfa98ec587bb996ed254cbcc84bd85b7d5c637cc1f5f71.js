
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f12() {
FuzzerInjectionPoint(2);
    return "-59952";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F13(a15, a16) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C17 extends F13 {

    constructor(a19, a20) {
FuzzerInjectionPoint(9);
        function F28(a30) {
FuzzerInjectionPoint(10);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        super();
FuzzerInjectionPoint(13);
        ({"c":f12,"e":f12,"length":f12,...f12} = "number");
FuzzerInjectionPoint(14);
        super[this];
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C17(-2147483647, C17);