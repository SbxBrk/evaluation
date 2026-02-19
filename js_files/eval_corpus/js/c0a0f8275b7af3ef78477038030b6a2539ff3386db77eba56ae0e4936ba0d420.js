
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /[BA\c~(?:ab|cde)+]/mdy;
FuzzerInjectionPoint(2);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = new F2("7", "7", "7");
FuzzerInjectionPoint(6);
const v8 = [-1.7976931348623157e+308,-3.9691683430800033,-5.0,-2.2250738585072014e-308];
FuzzerInjectionPoint(7);
const v9 = [337.05924815727985,859.1644951519327,2.220446049250313e-16,3.0,918.804032388844];
FuzzerInjectionPoint(8);
v9[9] = v9;
FuzzerInjectionPoint(9);
class C12 {

    2147483647;

    [v9] = v8;

    [v7] = "7";

    10 = v1;

    g = v9;

    [536870888] = -472338630;

}
FuzzerInjectionPoint(17);
const v13 = new C12();
FuzzerInjectionPoint(18);
d8.serializer.serialize(v13);