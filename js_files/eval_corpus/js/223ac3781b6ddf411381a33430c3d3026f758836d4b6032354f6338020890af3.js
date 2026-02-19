
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static m(a5) {
FuzzerInjectionPoint(3);
        function f6(a7) {
FuzzerInjectionPoint(4);
            return { [this]: a5, c: 869.4048998669382, ...a7 };
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        f6(f6(9007199254740991));
FuzzerInjectionPoint(7);
        f6(a5);
FuzzerInjectionPoint(8);
        return f6;
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v12 = new C3();
FuzzerInjectionPoint(12);
const v13 = v12?.constructor;
FuzzerInjectionPoint(13);
try { new v13(); } catch (e) {}
FuzzerInjectionPoint(14);
let v15;
FuzzerInjectionPoint(15);
try { v15 = new v13(); } catch (e) {}
FuzzerInjectionPoint(16);
try { v15.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(17);
const v17 = new C3();
FuzzerInjectionPoint(18);
const v18 = v17?.constructor;
FuzzerInjectionPoint(19);
try { new v18(); } catch (e) {}
FuzzerInjectionPoint(20);
const v20 = new C3();
FuzzerInjectionPoint(21);
const v21 = v20?.constructor;
FuzzerInjectionPoint(22);
try { new v21(); } catch (e) {}
FuzzerInjectionPoint(23);
[1663600418];
FuzzerInjectionPoint(24);
[-571780852,-16984,4294967297,984734462];
FuzzerInjectionPoint(25);
const v27 = 581 + 581;
FuzzerInjectionPoint(26);
function f28(a29, a30) {
FuzzerInjectionPoint(27);
    a29++;
FuzzerInjectionPoint(28);
    a30 ?? a30;
FuzzerInjectionPoint(29);
    Array.d = Array;
FuzzerInjectionPoint(30);
    Array.e = Array;
FuzzerInjectionPoint(31);
    const v34 = Array(581);
FuzzerInjectionPoint(32);
    v34.d = v34;
FuzzerInjectionPoint(33);
    function f35(a36) {
FuzzerInjectionPoint(34);
        function f37() {
FuzzerInjectionPoint(35);
        }
FuzzerInjectionPoint(36);
        try { f37.toString(); } catch (e) {}
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    try { f35.apply(v13, v13); } catch (e) {}
FuzzerInjectionPoint(39);
    Object.defineProperty(v34, 580, { enumerable: true, set: f35 });
FuzzerInjectionPoint(40);
    v34[580] = a29;
FuzzerInjectionPoint(41);
    return 255;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
const v40 = f28.prototype;
FuzzerInjectionPoint(44);
let v41;
FuzzerInjectionPoint(45);
try { v41 = v40.toString(); } catch (e) {}
FuzzerInjectionPoint(46);
try { v41.includes(v27); } catch (e) {}
FuzzerInjectionPoint(47);
const v43 = v40.constructor(255);
FuzzerInjectionPoint(48);
~v43;
FuzzerInjectionPoint(49);
v43 + v43;
FuzzerInjectionPoint(50);
let v46 = f28();
FuzzerInjectionPoint(51);
v46++;
FuzzerInjectionPoint(52);
%OptimizeMaglevOnNextCall(f28);
FuzzerInjectionPoint(53);
f28();