
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(3118);
FuzzerInjectionPoint(2);
Uint8ClampedArray.d = Uint8ClampedArray;
FuzzerInjectionPoint(3);
Uint8ClampedArray.d = Uint8ClampedArray;
FuzzerInjectionPoint(4);
const v5 = new Uint8ClampedArray(257);
FuzzerInjectionPoint(5);
function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    a10--;
FuzzerInjectionPoint(8);
    a11 >>> a11;
FuzzerInjectionPoint(9);
    a12 | a12;
FuzzerInjectionPoint(10);
    this.a = 1;
FuzzerInjectionPoint(11);
    this.e = v2;
FuzzerInjectionPoint(12);
    this.g = a10;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v16 = F7.apply;
FuzzerInjectionPoint(15);
try { v16(F7, 257); } catch (e) {}
FuzzerInjectionPoint(16);
new F7(1, 1, 3118, 3118);
FuzzerInjectionPoint(17);
const v19 = new F7(257, 1, 257, 257);
FuzzerInjectionPoint(18);
v19.a = v19;
FuzzerInjectionPoint(19);
new F7(1, 3118, 1, 257);
FuzzerInjectionPoint(20);
new Uint8ClampedArray(1);
FuzzerInjectionPoint(21);
549187200 * 549187200;
FuzzerInjectionPoint(22);
512 & 512;
FuzzerInjectionPoint(23);
Array.name = Array;
FuzzerInjectionPoint(24);
try { Array(Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(25);
const v30 = Array(122);
FuzzerInjectionPoint(26);
v30[40] = v30;
FuzzerInjectionPoint(27);
const v31 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(28);
const v32 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(29);
try { v32.slice(); } catch (e) {}
FuzzerInjectionPoint(30);
const v34 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(31);
function f35(a36, a37) {
FuzzerInjectionPoint(32);
    a36[79] = v5;
FuzzerInjectionPoint(33);
    a37 ?? a37;
FuzzerInjectionPoint(34);
    const v39 = { [v30]: v31, ...v34 };
FuzzerInjectionPoint(35);
    return v32;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);