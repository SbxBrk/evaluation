
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
class C2 extends C1 {

}
FuzzerInjectionPoint(5);
const v3 = { c: C2, __proto__: C1, ["268435456"]: C1 };
FuzzerInjectionPoint(6);
class C4 {

    1189984680;

    ["268435456"] = "268435456";

}
FuzzerInjectionPoint(10);
new C4();
FuzzerInjectionPoint(11);
class C6 extends C4 {

}
FuzzerInjectionPoint(13);
new C6();