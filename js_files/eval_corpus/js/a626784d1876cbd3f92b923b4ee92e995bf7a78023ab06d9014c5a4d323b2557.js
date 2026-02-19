
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [51970,-9223372036854775808,512,536870887,-2146389712,60579];
FuzzerInjectionPoint(4);
const v2 = [-1699624027,-9223372036854775808,-9223372036854775808,512,-12,64,-21343];
FuzzerInjectionPoint(5);
const v3 = [372,1073741823,655244642,-16,-1501804273,-12,9007199254740991,536870887,2];
FuzzerInjectionPoint(6);
function f4() {
FuzzerInjectionPoint(7);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
        const v12 = [v3];
FuzzerInjectionPoint(9);
        Reflect.apply(v2.indexOf, arguments, v12);
FuzzerInjectionPoint(10);
        return f4;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f6(C0, f4, ArrayBuffer, v1, v3);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f4();