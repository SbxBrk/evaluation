
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    return -17107358n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
try { f3(); } catch (e) {}
FuzzerInjectionPoint(5);
1 | 1;
FuzzerInjectionPoint(6);
const v11 = new Float64Array(9);
FuzzerInjectionPoint(7);
v11[8];
FuzzerInjectionPoint(8);
new Float32Array(847);
FuzzerInjectionPoint(9);
const v17 = [-3,-4294967295,59883,3,-1926439436,24061];
FuzzerInjectionPoint(10);
class C18 {

}
FuzzerInjectionPoint(12);
function f19() {
FuzzerInjectionPoint(13);
    v17.filter(f19, C18);
FuzzerInjectionPoint(14);
    return f19;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
C18.valueOf = f19;
FuzzerInjectionPoint(17);
const v23 = new BigInt64Array(128);
FuzzerInjectionPoint(18);
const v24 = v23[7];
FuzzerInjectionPoint(19);
function f25(a26, a27) {
FuzzerInjectionPoint(20);
    return v24.toString(a26);
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
try { f25(C18); } catch (e) {}
FuzzerInjectionPoint(23);
new Int32Array(8);
FuzzerInjectionPoint(24);
const v35 = new BigUint64Array(128);
FuzzerInjectionPoint(25);
let v36;
FuzzerInjectionPoint(26);
try { v36 = v35.fill(v35); } catch (e) {}
FuzzerInjectionPoint(27);
v36 ?? v36;
FuzzerInjectionPoint(28);
try { ("function").replaceAll("match", BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(29);
("function").lastIndexOf("match");