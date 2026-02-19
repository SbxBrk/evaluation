
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { new Set(); } catch (e) {}
FuzzerInjectionPoint(2);
try { new Set(); } catch (e) {}
FuzzerInjectionPoint(3);
const v6 = new Set();
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    return v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new Set();
FuzzerInjectionPoint(8);
try { ("growable").blink(f7); } catch (e) {}
FuzzerInjectionPoint(9);
const t8 = "MIN_VALUE";
FuzzerInjectionPoint(10);
t8[1] = "MIN_VALUE";
FuzzerInjectionPoint(11);
const v14 = [-5329,41842,-4096,257,-9007199254740990,-23378,-29248];
FuzzerInjectionPoint(12);
function f15(a16) {
FuzzerInjectionPoint(13);
    const v19 = ([9007199254740992,2103158854,6,9,8,512,-8,7]).toString()?.constructor;
FuzzerInjectionPoint(14);
    const v20 = v19?.fromCharCode;
FuzzerInjectionPoint(15);
    try { new v20(v19); } catch (e) {}
FuzzerInjectionPoint(16);
    try { new v19("growable"); } catch (e) {}
FuzzerInjectionPoint(17);
    for (let v23 = 0; v23 < 5; v23++) {
FuzzerInjectionPoint(18);
        -v23;
FuzzerInjectionPoint(19);
        v23 >>> v23;
FuzzerInjectionPoint(20);
        let [,v27,v28,v29] = [536870912,4];
FuzzerInjectionPoint(21);
        v28 ?? v28;
FuzzerInjectionPoint(22);
        v27++;
FuzzerInjectionPoint(23);
        a16[8] &= v29;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    return a16;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f15.e = f15;
FuzzerInjectionPoint(28);
const v32 = f15(f15);
FuzzerInjectionPoint(29);
v32[8] = v32;
FuzzerInjectionPoint(30);
f15(v14);
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f15);
FuzzerInjectionPoint(32);
f15(f15);
FuzzerInjectionPoint(33);