
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [35726,14767,5,127,-48625,32910,-14,44847,576366751,464211457];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v2 = [f1,f1];
FuzzerInjectionPoint(6);
v2.unshift(v0);
FuzzerInjectionPoint(7);
const v6 = ({}).constructor.preventExtensions(v2);
FuzzerInjectionPoint(8);
v6.pop(v6);
FuzzerInjectionPoint(9);