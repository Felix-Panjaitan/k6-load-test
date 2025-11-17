# Run Layer‑7 (HTTP) k6 tests via k6 Operator

Files used
- TestRun manifest: /Users/agusnovian/development/Felix/AM-AT/k6/kube/new/k6-test-run.yaml  
  [k6-test-run.yaml](/Users/agusnovian/development/Felix/AM-AT/k6/kube/new/k6-test-run.yaml)
- Test script: /Users/agusnovian/development/Felix/AM-AT/k6/kube/new/k6-test-script.js  
  [k6-test-script.js](/Users/agusnovian/development/Felix/AM-AT/k6/kube/new/k6-test-script.js)
- Optional custom k6 image (UDP/TCP): /Users/agusnovian/development/Felix/AM-AT/k6/kube/new/docker/

Prerequisites
- Kubernetes cluster (minikube, kind, GKE, EKS, AKS, etc.) and kubectl configured
- kubectl v1.20+ (compatible with your cluster)
- Docker (for building custom images) and docker buildx if building multi‑arch
- (Optional) Docker registry access if you push custom images

1) Clone the repo
```bash
git clone <your-repo-url>
cd <repo-dir>/kube/new
```

2) Install the k6 Operator
- Quick: follow upstream operator install docs: https://github.com/k6io/operator  
  Example (replace with the operator method you prefer — Helm or kubectl):
```bash
kubectl apply -f https://raw.githubusercontent.com/k6io/operator/main/deploy/k8s.yml
```
(If you use Helm, follow the operator repo instructions instead.)

3) Create the ConfigMap containing the k6 script
The TestRun manifest references a ConfigMap named `my-k6-script`. Create it from the included script:
```bash
kubectl create configmap my-k6-script --from-file=k6-test-script.js
```

4) Apply the TestRun manifest
This creates the k6 TestRun CR that the operator will execute:
```bash
kubectl apply -f k6-test-run.yaml
```

5) Configure settings (change target IP/URL, VUs, duration, parallelism)
- Edit the k6 script to change the target IP/URL or k6 options (VUs, duration, stages).
  Example (k6-test-script.js):
  ```js
  // change target
  const BASE_URL = "http://10.0.0.123:8080";

  // change load profile
  export let options = {
    vus: 50,
    duration: "2m",
    // or use stages:
    // stages: [{ duration: "1m", target: 50 }, { duration: "1m", target: 0 }]
  };
  ```
  ```yaml
  # in k6-test-run.yaml
  spec:
    parallelism: 5   # number of parallel runner pods
    # ...other spec fields...
  ```

6) Monitor the run
- See TestRun resource:
```bash
kubectl get testruns -n default
kubectl describe testrun prometheus-k6-test -n default
```
- Find runner pod(s) then stream logs:
```bash
kubectl get pods -n default
kubectl logs -f <runner-pod-name> -n default
```
Watch the logs for progress and final metrics output.
