
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(512);
FuzzerInjectionPoint(2);
new Uint8Array(256);
FuzzerInjectionPoint(3);
Int32Array.prototype;
FuzzerInjectionPoint(4);
new Int32Array(2746);
FuzzerInjectionPoint(5);
const v11 = new Date();
FuzzerInjectionPoint(6);
try { v11.toLocaleTimeString(); } catch (e) {}
FuzzerInjectionPoint(7);
[-4352,64,6,17379,6,1998747641,10,65535,-9881,3];
FuzzerInjectionPoint(8);
const v14 = [1472373649,-31955821,1856386430,268435441,-332199485,-14,4294967297,-2147483648,0];
FuzzerInjectionPoint(9);
try { v14.lastIndexOf(v2); } catch (e) {}
FuzzerInjectionPoint(10);
const v16 = [-22404,268435439,-22617,0,-1,-63483];
FuzzerInjectionPoint(11);
class C18 {

    [65536] = 65536;

}
FuzzerInjectionPoint(14);
try { C18.apply(Date, v16); } catch (e) {}
FuzzerInjectionPoint(15);
const v20 = new C18();
FuzzerInjectionPoint(16);
const v21 = { ...v20 };
FuzzerInjectionPoint(17);
v21[65536] = v21;