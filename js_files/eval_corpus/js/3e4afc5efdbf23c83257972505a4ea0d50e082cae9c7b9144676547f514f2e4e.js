
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C4 {

    #o(a6) {
FuzzerInjectionPoint(5);
        let v7 = "test";
FuzzerInjectionPoint(6);
        v7 = "string";
FuzzerInjectionPoint(7);
        return this;
FuzzerInjectionPoint(8);
    }

    [f0] = f0;

    2;

    2147483647;

}
FuzzerInjectionPoint(13);
new C4();
FuzzerInjectionPoint(14);
new C4();
FuzzerInjectionPoint(15);
const v12 = new C4();
FuzzerInjectionPoint(16);
v12[2147483647] = v12;
FuzzerInjectionPoint(17);
-13 >> -13;
FuzzerInjectionPoint(18);
const v18 = [13,4646,-5,49650,9,-128,-4294967297];
FuzzerInjectionPoint(19);
1073741824 - 1073741824;
FuzzerInjectionPoint(20);
v18.length &&= 35320;
FuzzerInjectionPoint(21);
v18.length = ("-307942872").length;
FuzzerInjectionPoint(22);
new Int8Array(1073741824);