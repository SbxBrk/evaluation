
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    return "4";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
[f4,"isArray","4"];
FuzzerInjectionPoint(7);
[];
FuzzerInjectionPoint(8);
[];
FuzzerInjectionPoint(9);
[];
FuzzerInjectionPoint(10);
const v11 = [];
FuzzerInjectionPoint(11);
try { v11.at(); } catch (e) {}
FuzzerInjectionPoint(12);
[];
FuzzerInjectionPoint(13);
class C14 {

}
FuzzerInjectionPoint(15);
function f15(a16) {
FuzzerInjectionPoint(16);
    new Int8Array();
FuzzerInjectionPoint(17);
    function f19() {
FuzzerInjectionPoint(18);
        return C14;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    const v20 = f19.call;
FuzzerInjectionPoint(21);
    try { v20(f4); } catch (e) {}
FuzzerInjectionPoint(22);
    try { v20(); } catch (e) {}
FuzzerInjectionPoint(23);
    arguments.b = arguments;
FuzzerInjectionPoint(24);
    function f24(a25, a26, a27, a28) {
FuzzerInjectionPoint(25);
        class C29 {

        }
FuzzerInjectionPoint(27);
        function F30(a32, a33, a34) {
FuzzerInjectionPoint(28);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
        }
FuzzerInjectionPoint(30);
        return arguments;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f15();
FuzzerInjectionPoint(34);
f15();
FuzzerInjectionPoint(35);
%OptimizeFunctionOnNextCall(f15);
FuzzerInjectionPoint(36);
f15();