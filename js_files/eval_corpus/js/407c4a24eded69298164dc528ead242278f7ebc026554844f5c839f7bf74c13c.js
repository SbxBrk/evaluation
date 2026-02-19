
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = new F2();
FuzzerInjectionPoint(5);
v4.toJSON = 1024;
FuzzerInjectionPoint(6);
const v5 = new F2();
FuzzerInjectionPoint(7);
v5.toJSON = 129;
FuzzerInjectionPoint(8);
const v6 = [v5,v4];
FuzzerInjectionPoint(9);
function F7() {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
class C9 extends F7 {

}
FuzzerInjectionPoint(14);
const v10 = new C9();
FuzzerInjectionPoint(15);
v10.toJSON = v6;
FuzzerInjectionPoint(16);
JSON.toJSON = v10;
FuzzerInjectionPoint(17);
JSON.parse(JSON.stringify(JSON));