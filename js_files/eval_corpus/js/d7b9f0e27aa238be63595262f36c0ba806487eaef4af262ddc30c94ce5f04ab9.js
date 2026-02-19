
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
    return {};
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f6.arguments = f6;
FuzzerInjectionPoint(8);
f6(2, 2, 1);
FuzzerInjectionPoint(9);
f6(53965, 53965, 2);
FuzzerInjectionPoint(10);
const t7 = 53965;
FuzzerInjectionPoint(11);
t7.b = 53965;
FuzzerInjectionPoint(12);
function f13() {
FuzzerInjectionPoint(13);
    function f15(a16, a17, a18, a19) {
FuzzerInjectionPoint(14);
        a16 ?? a16;
FuzzerInjectionPoint(15);
        a17 ?? a17;
FuzzerInjectionPoint(16);
        a18 ?? a18;
FuzzerInjectionPoint(17);
        return f13;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    function f23() {
FuzzerInjectionPoint(20);
        return f13;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    function f24(a25) {
FuzzerInjectionPoint(23);
        return a25;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    f24(Map);
FuzzerInjectionPoint(26);
    Object.defineProperty(f15, "toString", { configurable: true, get: f23, set: f24 });
FuzzerInjectionPoint(27);
    f15.apply(arguments, arguments).prototype;
FuzzerInjectionPoint(28);
    return f13;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f13.e = f13;
FuzzerInjectionPoint(31);
const v29 = f13();
FuzzerInjectionPoint(32);
v29.e = v29;
FuzzerInjectionPoint(33);
f13();
FuzzerInjectionPoint(34);
%OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(35);
f13();
FuzzerInjectionPoint(36);