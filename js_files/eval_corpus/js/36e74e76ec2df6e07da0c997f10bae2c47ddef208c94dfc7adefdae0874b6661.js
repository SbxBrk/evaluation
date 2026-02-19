
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [-1699624027,-9223372036854775808,-9223372036854775808,512,-12,64,-21343];
FuzzerInjectionPoint(4);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    const v8 = [f2,f2,f2];
FuzzerInjectionPoint(6);
    Reflect.apply(v1.indexOf, arguments, v8);
FuzzerInjectionPoint(7);
    return arguments;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2(C0);