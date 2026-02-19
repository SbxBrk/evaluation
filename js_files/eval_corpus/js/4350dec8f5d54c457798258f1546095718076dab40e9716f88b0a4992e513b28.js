
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[3.0,-39579.01595569542,0.4000598247024151,0.9265760585220973,-1e-15,-1e-15,1.7976931348623157e+308,-1.3072649961799252e+308];

class C1 {

}

const v3 = C1.constructor.d;

try { new v3(); } catch (e) {}

let v5 = -40726n;

v5--;

function f9(a10) {

    this.Map.set;

    const v14 = this.console;

    v14.groupEnd();

    let v16;

    try { v16 = v14.context(this); } catch (e) {}

    v16.profile(C1);

    try { v16.count(); } catch (e) {}

    return this;

}

const v19 = f9();

v19.fuzzilli();

try { v19(); } catch (e) {}

f9();

%OptimizeFunctionOnNextCall(f9);

f9();