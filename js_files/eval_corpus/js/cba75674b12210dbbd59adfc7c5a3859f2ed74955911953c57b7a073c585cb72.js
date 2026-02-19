
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f4() {
FuzzerInjectionPoint(7);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(9);
        const v7 = /0s4L/usy;
FuzzerInjectionPoint(10);
        v7.toString(v5, v6, v7, v5);
FuzzerInjectionPoint(11);
        const v9 = v6 << v6;
FuzzerInjectionPoint(12);
        function F10() {
FuzzerInjectionPoint(13);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        F10.length;
FuzzerInjectionPoint(16);
        function f13() {
FuzzerInjectionPoint(17);
            return F10;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        try { f13.apply(2175, v9); } catch (e) {}
FuzzerInjectionPoint(20);
        class C15 extends f13 {

        }
FuzzerInjectionPoint(22);
        C0.a = v6;
FuzzerInjectionPoint(23);
        Object.defineProperty(v5, -2, { get: Array, set: f1 });
FuzzerInjectionPoint(24);
        [-53112,128,19342,3,268435439,6,9223372036854775807];
FuzzerInjectionPoint(25);
        [4096,6,44652];
FuzzerInjectionPoint(26);
        [1073741825,9007199254740990,11265,60010,-57160,1000,3,0];
FuzzerInjectionPoint(27);
        v6++;
FuzzerInjectionPoint(28);
        [-9007199254740992,1000,0,9];
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    return v5;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f4();
FuzzerInjectionPoint(33);
f4();
FuzzerInjectionPoint(34);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(35);
f4();